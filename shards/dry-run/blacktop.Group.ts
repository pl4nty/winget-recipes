function ipsw(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'blacktop',
			repo: 'ipsw',
		},
		urls: [
			`https://github.com/blacktop/ipsw/releases/download/v{version}/${file}_{version}_windows_arm64.zip`,
			`https://github.com/blacktop/ipsw/releases/download/v{version}/${file}_{version}_windows_x86_64.zip`,
		],
	});
}

export default {
	'blacktop.ipsw': ipsw('ipsw'),
	'blacktop.ipswd': ipsw('ipswd'),
};
