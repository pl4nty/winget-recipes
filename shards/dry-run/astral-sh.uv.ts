export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'astral-sh',
		repo: 'uv',
	},
	urls: [
		'https://github.com/astral-sh/uv/releases/download/{version}/uv-i686-pc-windows-msvc.zip',
		'https://github.com/astral-sh/uv/releases/download/{version}/uv-x86_64-pc-windows-msvc.zip',
		'https://github.com/astral-sh/uv/releases/download/{version}/uv-aarch64-pc-windows-msvc.zip',
	],
});
