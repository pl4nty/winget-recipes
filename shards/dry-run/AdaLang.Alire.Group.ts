function alire(file: string, extension: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'alire-project',
			repo: 'alire',
		},
		urls: [
			`https://github.com/alire-project/alire/releases/download/v{version}/alr-{version}-${file}-x86_64-windows.${extension}`,
		],
	});
}

export default {
	'AdaLang.Alire': alire('installer', 'exe'),
	'AdaLang.Alire.Portable': alire('bin', 'zip'),
};
