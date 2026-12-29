export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://mango-lychee.nyc3.digitaloceanspaces.com/latest.yml',
	},
});
