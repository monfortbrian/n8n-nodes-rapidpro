import type { INodeProperties } from 'n8n-workflow';

export const groupDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['group'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a group',
				description: 'Create a new contact group',
				routing: { request: { method: 'POST', url: '/groups.json' } },
			},
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get many groups',
				description: 'List all groups, optionally filtered by name',
				routing: { request: { method: 'GET', url: '/groups.json' } },
			},
		],
		default: 'getMany',
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'Farmers - Eastern District',
		displayOptions: { show: { resource: ['group'], operation: ['create'] } },
		description: 'Name of the group to create',
		routing: { send: { type: 'body', property: 'name' } },
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: { resource: ['group'], operation: ['getMany'] } },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 250 },
		default: 50,
		displayOptions: {
			show: { resource: ['group'], operation: ['getMany'], returnAll: [false] },
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Name Filter',
		name: 'nameFilter',
		type: 'string',
		default: '',
		placeholder: 'Farmers',
		displayOptions: { show: { resource: ['group'], operation: ['getMany'] } },
		description: 'Filter groups by name (partial match)',
		routing: { send: { type: 'query', property: 'name' } },
	},
];