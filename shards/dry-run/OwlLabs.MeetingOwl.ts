export default defineShard({
	strategy: async () => {
		const response = await fetch(
			'https://dashboard.barn.owllabs.com/products/DESKTOPAPP/download/latest/exe',
			{ redirect: 'manual' },
		);
		const {
			groups: [version, build],
		} = Anthelion.match(
			decodeURIComponent(response.headers.get('location') ?? ''),
			/_(\d+(?:\.\d+)+)\((\d+)\)/,
		);

		return { version: `${version}.${build}` };
	},
	urls: [
		'https://dashboard.barn.owllabs.com/products/DESKTOPAPP/download/latest/exe',
		'https://dashboard.barn.owllabs.com/products/DESKTOPAPP/download/latest/msix',
	],
});
