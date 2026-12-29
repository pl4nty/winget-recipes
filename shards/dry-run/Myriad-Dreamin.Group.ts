function myriadDreamin(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Myriad-Dreamin',
			repo: 'tinymist',
		},
		urls: [
			`https://github.com/Myriad-Dreamin/tinymist/releases/download/v{version}/${file}-x86_64-pc-windows-msvc.zip`,
			`https://github.com/Myriad-Dreamin/tinymist/releases/download/v{version}/${file}-aarch64-pc-windows-msvc.zip`,
		],
	});
}

export default {
	'Myriad-Dreamin.Tinymist': myriadDreamin('tinymist'),
	'Myriad-Dreamin.TinymistDocsTool': myriadDreamin('tinymist-docs-tool'),
	'Myriad-Dreamin.TinymistViewer': myriadDreamin('tinymist-viewer'),
	'Myriad-Dreamin.Typlite': myriadDreamin('typlite'),
};
