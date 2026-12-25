export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updatetodo.evestudio.cn/latest.yml',
	},
});
