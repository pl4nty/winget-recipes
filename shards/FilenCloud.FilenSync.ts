export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://cdn.filen.io/@filen/desktop/release/latest/latest.yml',
	},
	urls: ['https://cdn.filen.io/@filen/desktop/release/v{version}/Filen_win_x64.exe'],
});
