// The download host rejects HEAD (403), so read the versioned filename from a ranged GET.
export default defineShard({
	strategy: async () => {
		const url = 'https://aifast.komect.com/portal/pc/downloadPcClient/1852100238471585872';
		const response = await Anthelion.ky(url, {
			headers: { Range: 'bytes=0-0' },
			timeout: 60_000,
			retry: 3,
		});
		await response.body?.cancel();
		const disposition = response.headers.get('content-disposition') ?? '';
		const version = /CMCCProxy_Setup_(\d+(?:\.\d+)+)_\d+\.exe/i.exec(disposition)?.[1];
		if (!version)
			throw new Error(
				`No CMCCProxy_Setup_<version> filename in Content-Disposition: ${disposition}`,
			);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	replace: true,
});
