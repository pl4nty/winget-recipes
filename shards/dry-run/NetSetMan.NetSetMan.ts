export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky.post('https://www.netsetman.com/update5.php').text();
		const {
			groups: [version],
		} = Anthelion.match(feed, /^\s*Version\s*=\s*([\d.]+)/im);

		return { version };
	},
	urls: ['https://www.netsetman.com/netsetman.exe'],
});
