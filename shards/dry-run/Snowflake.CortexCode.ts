export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://sfc-repo.snowflakecomputing.com/coco-desktop/updates/prod/versions/latest.yml',
		path: 'version',
	},
	urls: [
		'https://sfc-repo.snowflakecomputing.com/coco-desktop/downloads/latest/Cortex-Code-win32-x64-user-setup.exe',
		'https://sfc-repo.snowflakecomputing.com/coco-desktop/downloads/latest/Cortex-Code-win32-arm64-user-setup.exe',
	],
});
