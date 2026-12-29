export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://plangrid-windows-installer.s3.amazonaws.com/production/UpdateManifest2.json',
		regex: /(\d+(?:\.\d+)+)\/PlanGridSetup\.exe/i,
	},
	urls: [
		'https://plangrid-windows-installer.s3-accelerate.amazonaws.com/production/history/{version}/PlanGridSetup.exe',
	],
});
