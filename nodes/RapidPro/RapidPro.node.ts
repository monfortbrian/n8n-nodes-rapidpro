import type {
	IExecuteFunctions,
	IDataObject,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

import { contactDescription } from './resources/contact/index';
import { groupDescription } from './resources/group/index';
import { flowDescription } from './resources/flow/index';
import { messageDescription } from './resources/message/index';
import { broadcastDescription } from './resources/broadcast/index';
import {
	rapidProApiRequest,
	rapidProApiRequestAllItems,
	normalizeUrn,
} from './shared/transport';

export class RapidPro implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'RapidPro',
		name: 'rapidPro',
		icon: 'file:rapidpro.svg',
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Send SMS and WhatsApp messages, manage contacts, trigger flows, and broadcast alerts via RapidPro.',
		defaults: { name: 'RapidPro' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'rapidProApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Broadcast',
						value: 'broadcast',
						description: 'Send one message to many contacts or groups',
					},
					{
						name: 'Contact',
						value: 'contact',
						description: 'Create and manage contacts',
					},
					{
						name: 'Flow',
						value: 'flow',
						description: 'Start automated conversation flows and surveys',
					},
					{
						name: 'Group',
						value: 'group',
						description: 'Organize contacts into groups for targeting',
					},
					{
						name: 'Message',
						value: 'message',
						description: 'Send direct messages and retrieve message history',
					},
				],
				default: 'contact',
			},
			...contactDescription,
			...groupDescription,
			...flowDescription,
			...messageDescription,
			...broadcastDescription,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;

				let responseData: IDataObject | IDataObject[] = {};

				// ─── CONTACT ────────────────────────────────────────────────────
				if (resource === 'contact') {
					if (operation === 'create') {
						const urn = normalizeUrn(this.getNodeParameter('urn', i) as string);
						const body: IDataObject = { urns: [urn] };

						const name = this.getNodeParameter('name', i) as string;
						if (name) body.name = name;

						const language = this.getNodeParameter('language', i) as string;
						if (language) body.language = language;

						const groups = this.getNodeParameter('groups', i) as string[];
						if (groups?.length) body.groups = groups;

						const rawFields = this.getNodeParameter('fields', i) as {
							field?: Array<{ key: string; value: string }>;
						};
						if (rawFields?.field?.length) {
							const fieldsObj: IDataObject = {};
							for (const f of rawFields.field) {
								if (f.key) fieldsObj[f.key] = f.value;
							}
							body.fields = fieldsObj;
						}

						responseData = await rapidProApiRequest.call(this, 'POST', '/contacts.json', body);
					}

					if (operation === 'update') {
						const lookupBy = this.getNodeParameter('lookupBy', i) as string;
						const qs: IDataObject = {};

						if (lookupBy === 'uuid') {
							qs.uuid = this.getNodeParameter('uuid', i) as string;
						} else {
							qs.urn = normalizeUrn(this.getNodeParameter('urnLookup', i) as string);
						}

						const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;
						const body: IDataObject = {};

						if (updateFields.name) body.name = updateFields.name;
						if (updateFields.language) body.language = updateFields.language;
						if ((updateFields.groups as string[])?.length) body.groups = updateFields.groups;

						const rawFields = this.getNodeParameter('fields', i) as {
							field?: Array<{ key: string; value: string }>;
						};
						if (rawFields?.field?.length) {
							const fieldsObj: IDataObject = {};
							for (const f of rawFields.field) {
								if (f.key) fieldsObj[f.key] = f.value;
							}
							body.fields = fieldsObj;
						}

						responseData = await rapidProApiRequest.call(this, 'PATCH', '/contacts.json', body, qs);
					}

					if (operation === 'get') {
						const uuid = this.getNodeParameter('uuid', i) as string;
						const result = await rapidProApiRequest.call(this, 'GET', '/contacts.json', {}, { uuid });
						responseData = (result as { results: IDataObject[] }).results?.[0] ?? {};
					}

					if (operation === 'getMany') {
						const returnAll = this.getNodeParameter('returnAll', i) as boolean;
						const filters = this.getNodeParameter('filters', i) as IDataObject;
						const qs: IDataObject = {};

						if (filters.group) qs.group = filters.group;
						if (filters.urn) qs.urn = normalizeUrn(filters.urn as string);
						if (filters.after) qs.after = filters.after;
						if (filters.before) qs.before = filters.before;

						if (returnAll) {
							responseData = await rapidProApiRequestAllItems.call(this, '/contacts.json', qs);
						} else {
							const limit = this.getNodeParameter('limit', i) as number;
							qs.page_size = limit;
							const result = await rapidProApiRequest.call(this, 'GET', '/contacts.json', {}, qs);
							responseData = (result as { results: IDataObject[] }).results ?? [];
						}
					}

					if (operation === 'delete') {
						const uuid = this.getNodeParameter('uuid', i) as string;
						await rapidProApiRequest.call(this, 'DELETE', '/contacts.json', {}, { uuid });
						responseData = { success: true, uuid };
					}
				}

				// ─── GROUP ──────────────────────────────────────────────────────
				if (resource === 'group') {
					if (operation === 'create') {
						const name = this.getNodeParameter('name', i) as string;
						responseData = await rapidProApiRequest.call(this, 'POST', '/groups.json', { name });
					}

					if (operation === 'getMany') {
						const returnAll = this.getNodeParameter('returnAll', i) as boolean;
						const nameFilter = this.getNodeParameter('nameFilter', i) as string;
						const qs: IDataObject = {};
						if (nameFilter) qs.name = nameFilter;

						if (returnAll) {
							responseData = await rapidProApiRequestAllItems.call(this, '/groups.json', qs);
						} else {
							const limit = this.getNodeParameter('limit', i) as number;
							qs.page_size = limit;
							const result = await rapidProApiRequest.call(this, 'GET', '/groups.json', {}, qs);
							responseData = (result as { results: IDataObject[] }).results ?? [];
						}
					}
				}

				// ─── FLOW ───────────────────────────────────────────────────────
				if (resource === 'flow') {
					if (operation === 'getMany') {
						const returnAll = this.getNodeParameter('returnAll', i) as boolean;
						const qs: IDataObject = {};

						if (returnAll) {
							responseData = await rapidProApiRequestAllItems.call(this, '/flows.json', qs);
						} else {
							const limit = this.getNodeParameter('limit', i) as number;
							qs.page_size = limit;
							const result = await rapidProApiRequest.call(this, 'GET', '/flows.json', {}, qs);
							responseData = (result as { results: IDataObject[] }).results ?? [];
						}
					}

					if (operation === 'start') {
						const flowUuid = this.getNodeParameter('flowUuid', i) as string;
						const startType = this.getNodeParameter('startType', i) as string;
						const restartParticipants = this.getNodeParameter('restart_participants', i) as boolean;

						const body: IDataObject = {
							flow: flowUuid,
							restart_participants: restartParticipants,
						};

						if (startType === 'contacts') {
							const contacts = this.getNodeParameter('contacts', i) as string[];
							const uuids = contacts.filter((c) => /^[0-9a-f-]{36}$/.test(c));
							const urns = contacts
								.filter((c) => !/^[0-9a-f-]{36}$/.test(c))
								.map(normalizeUrn);
							if (uuids.length) body.contacts = uuids;
							if (urns.length) body.urns = urns;
						} else {
							body.groups = this.getNodeParameter('groups', i) as string[];
						}

						const rawExtra = this.getNodeParameter('extra', i) as {
							variable?: Array<{ key: string; value: string }>;
						};
						if (rawExtra?.variable?.length) {
							const extraObj: IDataObject = {};
							for (const v of rawExtra.variable) {
								if (v.key) extraObj[v.key] = v.value;
							}
							body.extra = extraObj;
						}

						responseData = await rapidProApiRequest.call(this, 'POST', '/flow_starts.json', body);
					}
				}

				// ─── MESSAGE ────────────────────────────────────────────────────
				if (resource === 'message') {
					if (operation === 'send') {
						const text = this.getNodeParameter('text', i) as string;
						const sendTo = this.getNodeParameter('sendTo', i) as string;
						const body: IDataObject = { text };

						if (sendTo === 'urns') {
							body.urns = (this.getNodeParameter('urns', i) as string[]).map(normalizeUrn);
						} else if (sendTo === 'contacts') {
							body.contacts = this.getNodeParameter('contacts', i) as string[];
						} else {
							body.groups = this.getNodeParameter('groups', i) as string[];
						}

						responseData = await rapidProApiRequest.call(this, 'POST', '/broadcasts.json', body);
					}

					if (operation === 'getMany') {
						const returnAll = this.getNodeParameter('returnAll', i) as boolean;
						const filters = this.getNodeParameter('filters', i) as IDataObject;
						const qs: IDataObject = {};

						if (filters.contact) qs.contact = filters.contact;
						if (filters.direction) qs.direction = filters.direction;
						if (filters.after) qs.after = filters.after;
						if (filters.before) qs.before = filters.before;

						if (returnAll) {
							responseData = await rapidProApiRequestAllItems.call(this, '/messages.json', qs);
						} else {
							const limit = this.getNodeParameter('limit', i) as number;
							qs.page_size = limit;
							const result = await rapidProApiRequest.call(this, 'GET', '/messages.json', {}, qs);
							responseData = (result as { results: IDataObject[] }).results ?? [];
						}
					}
				}

				// ─── BROADCAST ──────────────────────────────────────────────────
				if (resource === 'broadcast') {
					if (operation === 'create') {
						const text = this.getNodeParameter('text', i) as string;
						const targetType = this.getNodeParameter('targetType', i) as string;
						const body: IDataObject = { text };

						if (targetType === 'groups') {
							body.groups = this.getNodeParameter('groups', i) as string[];
						} else if (targetType === 'contacts') {
							body.contacts = this.getNodeParameter('contacts', i) as string[];
						} else {
							body.urns = (this.getNodeParameter('urns', i) as string[]).map(normalizeUrn);
						}

						responseData = await rapidProApiRequest.call(this, 'POST', '/broadcasts.json', body);
					}

					if (operation === 'getMany') {
						const returnAll = this.getNodeParameter('returnAll', i) as boolean;
						const qs: IDataObject = {};

						if (returnAll) {
							responseData = await rapidProApiRequestAllItems.call(this, '/broadcasts.json', qs);
						} else {
							const limit = this.getNodeParameter('limit', i) as number;
							qs.page_size = limit;
							const result = await rapidProApiRequest.call(this, 'GET', '/broadcasts.json', {}, qs);
							responseData = (result as { results: IDataObject[] }).results ?? [];
						}
					}
				}

				const outputItems = (Array.isArray(responseData) ? responseData : [responseData]).map(
					(item) => ({ json: item }),
				);
				returnData.push(...outputItems);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message }, pairedItem: i });
					continue;
				}
				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
			}
		}

		return [returnData];
	}
}