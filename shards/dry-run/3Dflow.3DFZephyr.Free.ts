export default defineShard({
	strategy: async () => {
		// The update service only answers a client that reports an installed version. Report the
		// major.minor release announced on the product page, which every x.yzz build is newer than.
		const page = await fetch('https://www.3dflow.net/3df-zephyr-free/').then((response) =>
			response.text(),
		);
		const installed = /3DF Zephyr (\d+\.\d+) is out now/i.exec(page)?.[1];
		if (!installed) throw new Error('3DF Zephyr release announcement not found');

		const answer = await fetch('https://3dflow.net/zephyr-network/networkMessage.php', {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: new URLSearchParams({
				action: 'getInstaller',
				architecture: 'x64',
				product: '3DF Zephyr Free',
				ver: installed,
			}),
		}).then((response) => response.text());
		const { url, version } =
			/(?<url>https:\/\/3df-eu\.fra1\.digitaloceanspaces\.com\/(?<version>\d+(?:\.\d+)+)\/3DF Zephyr Free v\d+(?:\.\d+)+ \(x64\)\.exe)/i.exec(
				answer,
			)?.groups ?? {};
		if (!url || !version) throw new Error('3DF Zephyr Free installer not found');

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [encodeURI(url)],
	releaseNotes: { releaseNotesUrl: 'https://www.3dflow.net/category/news/' },
});
