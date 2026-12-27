export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://dumate-app-public.cdn.bcebos.com/release-info/artifacts-update/latest.yml',
	},
});
