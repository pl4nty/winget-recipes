function build2(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'build2',
			repo: 'build2-toolchain',
		},
		urls: [
			`https://github.com/build2/build2-toolchain/releases/download/{github.rawTag}/build2-toolchain-{version}-x86_64-windows10-${file}.zip`,
		],
	});
}

export default {
	'build2.build2.MinGW': build2('mingw-gcc14'),
	'build2.build2.MSVC': build2('msvc17'),
};
