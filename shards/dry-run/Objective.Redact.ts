export default defineShard({
	strategy: 'json',
	version: '{version}.0',
	json: {
		url: 'https://s3-ap-southeast-2.amazonaws.com/redactdownload.objective.com/Objective_Redact_x86.json',
		path: 'Details.Version',
	},
	urls: [
		'https://s3-ap-southeast-2.amazonaws.com/redactdownload.objective.com/Objective_Redact_x86.msi',
		'https://s3-ap-southeast-2.amazonaws.com/redactdownload.objective.com/Objective_Redact_x64.msi',
	],
});
