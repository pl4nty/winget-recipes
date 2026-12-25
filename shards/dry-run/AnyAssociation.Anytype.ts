export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://anytype-release.fra1.cdn.digitaloceanspaces.com/latest.yml',
	},
});
