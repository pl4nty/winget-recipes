export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.deepseek.com/dsh-desk/feeds/win-x64/nightly.yml',
	},
});
