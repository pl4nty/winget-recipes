function nextTrace(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'nxtrace',
			repo: 'NTrace-core',
		},
		urls: [
			`https://github.com/nxtrace/NTrace-core/releases/download/v{version}/${file}_windows_386.exe`,
			`https://github.com/nxtrace/NTrace-core/releases/download/v{version}/${file}_windows_amd64.exe`,
			`https://github.com/nxtrace/NTrace-core/releases/download/v{version}/${file}_windows_arm64.exe`,
		],
	});
}

export default {
	'NextTrace.NextTrace.Tiny': nextTrace('nexttrace-tiny'),
	'NextTrace.NTR': nextTrace('ntr'),
};
