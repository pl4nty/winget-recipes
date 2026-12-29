export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.desktop.evernote.com/win/public/latest.yml',
	},
});
