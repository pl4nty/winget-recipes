function nextExam(name: string) {
	return defineShard({
		strategy: 'github-release',
		version: {
			source: 'display',
		},
		github: {
			owner: 'Bildungsportal',
			repo: 'next-exam',
			method: 'api-sort',
			assetRegex: new RegExp(
				String.raw`^(?:Next\-Exam\-${name}_\d+\.\d+\.\d+\.\d+_\d+_x64\.msi)$`,
				'i',
			),
		},
	});
}

export default {
	'Bildungsportal.Next-Exam-Student': nextExam('Student'),
	'Bildungsportal.Next-Exam-Teacher': nextExam('Teacher'),
};
