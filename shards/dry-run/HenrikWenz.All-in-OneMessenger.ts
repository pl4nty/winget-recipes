export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://all-in-one-messenger.ams3.digitaloceanspaces.com/latest.yml',
	},
});
