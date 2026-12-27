export default defineShard({
	strategy: async () => {
		// The update API needs a form-encoded body; an installed version of 0 always gets the latest release.
		const { data } = (await fetch('https://alimei-api.aliyun.com/v1/system/appver', {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: new URLSearchParams({
				data: JSON.stringify({ appname: 'alimail_standard_redcoast_win', appVersion: '0' }),
				accesstoken: '',
			}),
		}).then((response) => response.json())) as { data?: { filePath: string; version: string } };
		if (!data?.version) throw new Error('AliMail version not found');
		const prefix = `${data.filePath.replace(/\/$/, '')}/${data.version}`;

		return { version: data.version, data: { prefix, data } };
	},
	urls: ({ data: { prefix, data } }) => [
		`${prefix}/updater/win32/x64/AliMail-${data.version}-x64.exe`,
	],
	releaseNotes: { releaseNotesUrl: 'https://help.aliyun.com/document_detail/2530746.html' },
});
