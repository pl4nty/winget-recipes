export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://static.kbs.co.kr/kong/latest.yml',
	},
});
