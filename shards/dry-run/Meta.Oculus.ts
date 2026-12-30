export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.oculus.com/download_app/?id=1582076955407037', {
			method: 'HEAD',
			redirect: 'manual',
		});
		const {
			groups: [id],
		} = Anthelion.match(page.headers.get('location') ?? '', /[?&]id=(\d+)/);
		const url = `https://securecdn.oculus.com/binaries/download/?id=${id}`;
		const { versions } = await Anthelion.komac.analyzeInstaller(url);

		return { version: versions.product!.split('.').slice(0, 3).join('.'), data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
