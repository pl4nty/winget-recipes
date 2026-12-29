export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download-center.pcon-solutions.com/index.php?rest_route=/wp/v2/posts/933',
		regex: /\s*VR-Viewer\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.pcon-solutions.com/pCon/plannerPlugins/VR-Viewer/current_version/VR-Viewer_Plugin_Installer.exe',
	],
});
