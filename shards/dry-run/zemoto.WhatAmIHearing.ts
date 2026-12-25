export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zemoto',
		repo: 'WhatAmIHearing',
	},
	urls: ['https://github.com/zemoto/WhatAmIHearing/releases/download/{version}/WhatAmIHearing.zip'],
});
