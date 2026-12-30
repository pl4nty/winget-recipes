export default defineShard({
	strategy: async () => {
		// The endpoint returns the installer for the platform in the user agent.
		const response = await fetch(
			'https://qatgqujbd2.execute-api.us-west-2.amazonaws.com/prod/getCurrentVersion',
			{ headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } },
		);
		const { Native } = (await response.json()) as {
			Native: { version: string; installer_url: string };
		};
		return { version: Native.version, data: Native };
	},
	urls: ['{data.installer_url}'],
});
