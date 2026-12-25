export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.luminescence-software.org/get_latest_version.php?software=metatogger',
		path: 'version',
	},
	urls: [
		'https://api.luminescence-software.org/download.php?software=metatogger&installer=msi&version={version|.|}',
		'https://api.luminescence-software.org/download.php?software=metatogger&installer=exe&version={version|.|}',
	],
});
