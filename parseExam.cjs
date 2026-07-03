const fs = require('fs');

function parseExam(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const sections = [];
    let currentSection = null;
    let currentQuestion = null;
    let inCodeBlock = false;
    let codeBuffer = '';
    let inAnswer = false;
    let answerBuffer = '';

    const lines = content.split('\n');

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (line.startsWith('```')) {
            inCodeBlock = !inCodeBlock;
            if (!inCodeBlock && currentQuestion) {
                if (currentQuestion.type === 'fill-in') {
                    currentQuestion.code = codeBuffer.trim();
                } else if (currentQuestion.type === 'program-reading') {
                    if (!currentQuestion.code) {
                        currentQuestion.code = codeBuffer.trim();
                    } else {
                        currentQuestion.output = codeBuffer.trim();
                    }
                } else if (currentQuestion.type === 'programming') {
                    if (!currentQuestion.code) {
                        currentQuestion.code = codeBuffer.trim();
                    } else {
                        currentQuestion.output = codeBuffer.trim();
                    }
                } else if (currentQuestion.type === 'short-answer') {
                    currentQuestion.example = codeBuffer.trim();
                } else if (currentQuestion.type === 'multiple-choice') {
                    currentQuestion.code = codeBuffer.trim();
                }
                codeBuffer = '';
            }
            continue;
        }

        if (inCodeBlock) {
            codeBuffer += line + '\n';
            continue;
        }

        if (inAnswer) {
            if (line.startsWith('**Explanation**') || line.startsWith('**Exam Tip**') || line.startsWith('**Example**') || line.startsWith('---')) {
                inAnswer = false;
                currentQuestion.answer = answerBuffer.trim();
                answerBuffer = '';
            } else {
                answerBuffer += line + '\n';
            }
        }

        if (inAnswer) continue;

        if (line.startsWith('---')) {
            if (currentQuestion && currentSection) {
                currentSection.questions.push(currentQuestion);
                currentQuestion = null;
            }
            continue;
        }

        if (line.startsWith('## ')) {
            if (currentSection) {
                if (currentQuestion) {
                    currentSection.questions.push(currentQuestion);
                    currentQuestion = null;
                }
                sections.push(currentSection);
            }
            const sectionTitle = line.replace('## ', '').trim();
            let sectionType = 'other';
            let sectionName = sectionTitle;
            
            if (sectionTitle.includes('选择题')) {
                sectionType = 'multiple-choice';
                sectionName = '选择题 (Multiple Choice)';
            } else if (sectionTitle.includes('填空题')) {
                sectionType = 'fill-in';
                sectionName = '填空题 (Fill-in-the-Blank)';
            } else if (sectionTitle.includes('程序阅读')) {
                sectionType = 'program-reading';
                sectionName = '程序阅读题 (Program Reading)';
            } else if (sectionTitle.includes('问答')) {
                sectionType = 'short-answer';
                sectionName = '问答题 (Short Answer)';
            } else if (sectionTitle.includes('编程')) {
                sectionType = 'programming';
                sectionName = '编程题 (Programming)';
            }

            if (sectionType === 'other') {
                currentSection = null;
                continue;
            }

            currentSection = {
                title: sectionName,
                type: sectionType,
                questions: []
            };
            continue;
        }

        if (!currentSection) continue;

        if (line.startsWith('### ') || line.startsWith('#### ')) {
            if (currentQuestion) {
                currentSection.questions.push(currentQuestion);
            }
            const questionTitle = line.replace(/^###+ /, '').trim();
            
            currentQuestion = {
                title: questionTitle,
                type: currentSection.type,
                options: [],
                code: '',
                output: '',
                answer: '',
                explanation: '',
                examTip: '',
                stem: '',
                example: ''
            };
            continue;
        }

        if (!currentQuestion) continue;

        if (line.startsWith('**Question**:') || line.startsWith('**Question**:')) {
            currentQuestion.stem = line.replace('**Question**:', '').trim();
            continue;
        }

        if (line.startsWith('**Requirements**:')) {
            currentQuestion.stem = line.replace('**Requirements**:', '').trim();
            continue;
        }

        if (line.startsWith('A)') || line.startsWith('B)') || line.startsWith('C)') || line.startsWith('D)')) {
            currentQuestion.options.push({
                label: line.charAt(0),
                text: line.substring(3).trim()
            });
            continue;
        }

        if (line.startsWith('**Answer**:') || line.startsWith('**Answer**:')) {
            const answerText = line.replace('**Answer**:', '').trim().replace(/`/g, '');
            if (answerText) {
                currentQuestion.answer = answerText;
            } else {
                inAnswer = true;
            }
            continue;
        }

        if (line.startsWith('**Explanation**:')) {
            currentQuestion.explanation = '';
            i++;
            while (i < lines.length && !lines[i].startsWith('**') && !lines[i].startsWith('---')) {
                if (lines[i].trim()) {
                    currentQuestion.explanation += (currentQuestion.explanation ? '\n' : '') + lines[i].trim();
                }
                i++;
            }
            i--;
            continue;
        }

        if (line.startsWith('**Exam Tip**:')) {
            currentQuestion.examTip = line.replace('**Exam Tip**:', '').trim();
            continue;
        }

        if (line.startsWith('**Code**:')) {
            continue;
        }

        if (line.startsWith('**Output**:')) {
            continue;
        }

        if (line.startsWith('**Example**:')) {
            continue;
        }
    }

    if (currentQuestion && currentSection) {
        currentSection.questions.push(currentQuestion);
    }
    if (currentSection) {
        sections.push(currentSection);
    }

    return {
        title: 'Java Exam Practice',
        sections: sections.filter(s => s.type !== 'other' && s.questions.length > 0)
    };
}

const examData = parseExam('ExamPractice.md');
fs.writeFileSync('examData.json', JSON.stringify(examData, null, 2));
console.log('Exam data parsed successfully!');
console.log(`Total sections: ${examData.sections.length}`);
examData.sections.forEach(s => {
    console.log(`  - ${s.title}: ${s.questions.length} questions`);
});