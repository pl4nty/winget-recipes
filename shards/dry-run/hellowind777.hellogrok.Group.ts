function hellogrok(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'hellowind777',
			repo: 'hellogrok',
		},
		urls: [
			`https://github.com/hellowind777/hellogrok/releases/download/v{version}/hellogrok-${file}windows-amd64.exe`,
			`https://github.com/hellowind777/hellogrok/releases/download/v{version}/hellogrok-${file}windows-arm64.exe`,
		],
	});
}

export default {
	'hellowind777.hellogrok': hellogrok(''),
	'hellowind777.hellogrok.CLI': hellogrok('cli-'),
};
