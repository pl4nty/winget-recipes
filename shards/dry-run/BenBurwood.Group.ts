function benBurwood(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ben-burwood',
			repo: 'window',
		},
		urls: [
			`https://github.com/ben-burwood/window/releases/download/{version}/${file}_{version}_x64-setup.exe`,
		],
	});
}

export default {
	'BenBurwood.DataFramer': benBurwood('data-framer'),
	'BenBurwood.DocViewer': benBurwood('doc-viewer'),
	'BenBurwood.DrawingPaner': benBurwood('drawing-paner'),
	'BenBurwood.ImageShutter': benBurwood('image-shutter'),
	'BenBurwood.MapWindower': benBurwood('map-windower'),
};
