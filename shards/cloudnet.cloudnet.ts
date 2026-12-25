export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://pkgs.cloudnet.world/stable/windows/',
		regex: /href="CloudNet_v(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: ['https://pkgs.cloudnet.world/stable/windows/CloudNet_v{version}.exe'],
});
