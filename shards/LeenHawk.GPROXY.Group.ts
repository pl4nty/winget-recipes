function gproxy(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'LeenHawk',
			repo: 'gproxy',
		},
		urls: [
			`https://github.com/LeenHawk/gproxy/releases/download/{github.rawTag}/gproxy-${file}windows-x86_64.msix`,
			`https://github.com/LeenHawk/gproxy/releases/download/{github.rawTag}/gproxy-${file}windows-aarch64.msix`,
		],
	});
}

export default {
	'LeenHawk.GPROXY.CLI': gproxy(''),
	'LeenHawk.GPROXY.Desktop': gproxy('tauri-'),
};
