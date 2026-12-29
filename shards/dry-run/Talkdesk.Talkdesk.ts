export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://td-infra-prd-us-east-1-s3-atlaselectron.s3.amazonaws.com/latest.yml',
	},
	urls: [
		'https://td-infra-prd-us-east-1-s3-atlaselectron.s3.amazonaws.com/talkdesk-{version}.exe',
		'https://td-infra-prd-us-east-1-s3-atlaselectron.s3.amazonaws.com/talkdesk-{version}.msi',
	],
});
