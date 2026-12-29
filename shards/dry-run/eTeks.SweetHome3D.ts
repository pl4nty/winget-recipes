export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/sweethome3d/rss?path=/SweetHome3D',
		regex: /SweetHome3D-(\d+(?:\.\d+)+)-windows\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/sweethome3d/files/SweetHome3D/SweetHome3D-{version}/SweetHome3D-{version}-windows.exe/download',
	],
});
