import type { INodeProperties } from 'n8n-workflow';

export const flowDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['flow'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get many flows',
				description: 'List all flows in your RapidPro workspace',
				routing: { request: { method: 'GET', url: '/flows.json' } },
			},
			{
				name: 'Start',
				value: 'start',
				action: 'Start a flow',
				description:
					'Trigger a flow for one or more contacts or a group - surveys, reminders, triage sequences',
				routing: { request: { method: 'POST', url: '/flow_starts.json' } },
			},
		],
		default: 'getMany',
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: { resource: ['flow'], operation: ['getMany'] } },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 250 },
		default: 50,
		displayOptions: {
			show: { resource: ['flow'], operation: ['getMany'], returnAll: [false] },
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Flow UUID',
		name: 'flowUuid',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['flow'], operation: ['start'] } },
		description: 'UUID of the flow to start. Use Get Many to find UUIDs.',
		routing: { send: { type: 'body', property: 'flow' } },
	},
	{
		displayName: 'Start Contacts By',
		name: 'startType',
		type: 'options',
		required: true,
		default: 'contacts',
		displayOptions: { show: { resource: ['flow'], operation: ['start'] } },
		options: [
			{ name: 'Contacts (URNs or UUIDs)', value: 'contacts' },
			{ name: 'Group', value: 'groups' },
		],
		description: 'Target individual contacts or an entire group',
	},
	{
		displayName: 'Contact URNs or UUIDs',
		name: 'contacts',
		type: 'string',
		typeOptions: { multipleValues: true },
		required: true,
		default: [],
		placeholder: 'tel:+250788123456',
		displayOptions: {
			show: { resource: ['flow'], operation: ['start'], startType: ['contacts'] },
		},
		description:
			'Phone numbers (tel:+250788123456) or contact UUIDs. Multiple values allowed.',
	},
	{
		displayName: 'Group UUIDs',
		name: 'groups',
		type: 'string',
		typeOptions: { multipleValues: true },
		required: true,
		default: [],
		displayOptions: {
			show: { resource: ['flow'], operation: ['start'], startType: ['groups'] },
		},
		description: 'UUIDs of groups whose members will all enter the flow',
	},
	{
		displayName: 'Restart Participants',
		name: 'restart_participants',
		type: 'boolean',
		default: false,
		displayOptions: { show: { resource: ['flow'], operation: ['start'] } },
		description: 'Whether to restart contacts who are already active in this flow',
		routing: { send: { type: 'body', property: 'restart_participants' } },
	},
	{
		displayName: 'Extra Variables',
		name: 'extra',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true },
		default: {},
		displayOptions: { show: { resource: ['flow'], operation: ['start'] } },
		description:
			'Variables injected into the flow. Reference as @extra.key in flow messages - e.g. @extra.appointment_date, @extra.clinic_name.',
		options: [
			{
				name: 'variable',
				displayName: 'Variable',
				values: [
					{
						displayName: 'Key',
						name: 'key',
						type: 'string',
						default: '',
						placeholder: 'appointment_date',
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'string',
						default: '',
						placeholder: '2024-03-15',
					},
				],
			},
		],
	},
];