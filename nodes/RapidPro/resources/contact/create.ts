import type { INodeProperties } from 'n8n-workflow';

const showFor = { resource: ['contact'], operation: ['create'] };

export const contactCreateDescription: INodeProperties[] = [
	{
		displayName: 'Phone Number (URN)',
		name: 'urn',
		type: 'string',
		required: true,
		default: '',
		placeholder: '+250788123456',
		displayOptions: { show: showFor },
		description:
			'Phone number for this contact. Accepts +250788123456 or tel:+250788123456. For WhatsApp use whatsapp:+250788123456.',
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		default: '',
		displayOptions: { show: showFor },
		description: 'Full name of the contact',
	},
	{
		displayName: 'Language',
		name: 'language',
		type: 'string',
		default: '',
		placeholder: 'eng',
		displayOptions: { show: showFor },
		description: 'ISO 639-3 language code - e.g. eng, kin, swa, fra',
	},
	{
		displayName: 'Groups',
		name: 'groups',
		type: 'string',
		typeOptions: { multipleValues: true },
		default: [],
		placeholder: 'Add group UUID',
		displayOptions: { show: showFor },
		description: 'UUIDs of groups to add this contact to',
	},
	{
		displayName: 'Custom Fields',
		name: 'fields',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true },
		default: {},
		displayOptions: { show: showFor },
		description: 'Custom contact fields (must already exist in RapidPro)',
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
						description: 'Field key as defined in RapidPro',
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'string',
						default: '',
						placeholder: 'Nyagatare',
						description: 'Value for this field',
					},
				],
			},
		],
	},
];