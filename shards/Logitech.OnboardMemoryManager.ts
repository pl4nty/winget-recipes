export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.logi.com/api/v2/help_center/en-us/articles.json?label_names=webcontent=productdownload,websoftware=d3e2d42a-2b53-11eb-bf13-a5ea3d8273f5',
		regex: /OnboardMemoryManager_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download01.logi.com/web/ftp/pub/techsupport/gaming/OnboardMemoryManager_{version}.exe',
	],
});
