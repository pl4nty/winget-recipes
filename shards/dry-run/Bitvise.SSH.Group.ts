function ssh(page: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://bitvise.com/versions/${page}`,
			regex: new RegExp(
				String.raw`<version ver="(?<version>\d+(?:\.\d+)+)"[^>]*\sinstaller="(?<installer>https:\/\/dl\.bitvise\.com\/${page}-\d+\.exe)"`,
				'i',
			),
		},
		urls: ['{captures.installer}'],
	});
}

export default {
	'Bitvise.SSH.Client': ssh('BvSshClient'),
	'Bitvise.SSH.Server': ssh('BvSshServer'),
};
