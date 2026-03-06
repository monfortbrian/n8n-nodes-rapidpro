import type { INodeProperties } from 'n8n-workflow';

export const contactGetDescription: INodeProperties[] = [
	{
		displayName: 'UUID',
		name: 'uuid',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['contact'], operation: ['get'] } },
		description: 'UUID of the contact to retrieve',
	},
];

export const contactGetManyDescription: INodeProperties[] = [
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: { resource: ['contact'], operation: ['getMany'] } },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 250 },
		default: 50,
		displayOptions: {
			show: { resource: ['contact'], operation: ['getMany'], returnAll: [false] },
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['contact'], operation: ['getMany'] } },
		options: [
			{
				displayName: 'Group UUID',
				name: 'group',
				type: 'string',
				default: '',
				description: 'Return only contacts in this group (UUID or name)',
			},
			{
				displayName: 'Phone Number (URN)',
				name: 'urn',
				type: 'string',
				default: '',
				placeholder: '+250788123456',
				description: 'Return contacts with this phone number',
			},
			{
				displayName: 'Modified After',
				name: 'after',
				type: 'dateTime',
				default: '',
				description: 'Return contacts modified after this date',
			},
			{
				displayName: 'Modified Before',
				name: 'before',
				type: 'dateTime',
				default: '',
				description: 'Return contacts modified before this date',
			},
		],
	},
];