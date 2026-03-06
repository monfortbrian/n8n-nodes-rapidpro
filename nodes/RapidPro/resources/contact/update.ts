import type { INodeProperties } from 'n8n-workflow';

const showFor = { resource: ['contact'], operation: ['update'] };

export const contactUpdateDescription: INodeProperties[] = [
	{
		displayName: 'Lookup By',
		name: 'lookupBy',
		type: 'options',
		required: true,
		default: 'uuid',
		displayOptions: { show: showFor },
		options: [
			{ name: 'UUID', value: 'uuid' },
			{ name: 'Phone Number (URN)', value: 'urn' },
		],
		description: 'How to identify the contact to update',
	},
	{
		displayName: 'UUID',
		name: 'uuid',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: { ...showFor, lookupBy: ['uuid'] } },
		description: 'The UUID of the contact to update',
	},
	{
		displayName: 'Phone Number (URN)',
		name: 'urnLookup',
		type: 'string',
		default: '',
		required: true,
		placeholder: '+250788123456',
		displayOptions: { show: { ...showFor, lookupBy: ['urn'] } },
		description: 'Phone number of the contact to update',
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showFor },
		options: [
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Updated full name',
			},
			{
				displayName: 'Language',
				name: 'language',
				type: 'string',
				default: '',
				placeholder: 'eng',
				description: 'ISO 639-3 language code',
			},
			{
				displayName: 'Groups',
				name: 'groups',
				type: 'string',
				typeOptions: { multipleValues: true },
				default: [],
				description: 'Replace contact groups with these UUIDs',
			},
		],
	},
	{
		displayName: 'Custom Fields',
		name: 'fields',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true },
		default: {},
		displayOptions: { show: showFor },
		description: 'Custom contact fields to update',
		options: [
			{
				name: 'field',
				displayName: 'Field',
				values: [
					{
						displayName: 'Key',
						name: 'key',
						type: 'string',
						default: '',
						placeholder: 'district',
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'string',
						default: '',
					},
				],
			},
		],
	},
];