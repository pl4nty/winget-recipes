export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky('https://install.julialang.org/Julia.appinstaller').text();
		const {
			groups: [version],
		} = Anthelion.match(feed, /Version="([\d.]+)"/);

		return { version };
	},
	urls: [
		'https://julialang-s3.julialang.org/juliaup/winappinstaller/Julia-x86-{version}.appx',
		'https://julialang-s3.julialang.org/juliaup/winappinstaller/Julia-x64-{version}.appx',
	],
});
