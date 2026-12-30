export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ige-xao-delivery.j-doc.com/s/yn3owLNPwKYnXCm',
		regex: /SEE_ELECTRICAL-[^"<]*?\((?<version>\d+(?:\.\d+)+)\)[^"<]*\.exe/,
	},
	urls: ['https://ige-xao-delivery.j-doc.com/s/yn3owLNPwKYnXCm/download'],
});
