function binaryMark(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://download.binarymark.com/packages/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://download.binarymark.com/packages/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'BinaryMark.BatchImageConverter': binaryMark('pid0050506t'),
	'BinaryMark.BatchImageEnhancer': binaryMark('pid0040506t'),
	'BinaryMark.BatchImageResizer': binaryMark('pid0020506t'),
	'BinaryMark.BatchImageSplitter': binaryMark('pid0150506t'),
	'BinaryMark.BatchImageWatermarker': binaryMark('pid0030506t'),
	'BinaryMark.BatchPhotoFace': binaryMark('pid0140506t'),
	'BinaryMark.BiorhythmsCalculator': binaryMark('pid0060300t'),
};
