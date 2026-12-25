export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.luminescence-software.org/get_latest_version.php?software=echosync',
		path: 'version',
	},
	urls: [
		'https://api.luminescence-software.org/download.php?software=echosync&installer=msi&version={version|.|}',
	],
});
