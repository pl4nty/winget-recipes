export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://storage.googleapis.com/v2-public.shade.inc/releases/stable/win/latest.yml',
	},
});
