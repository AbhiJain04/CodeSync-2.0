import MonacoEditor from '@monaco-editor/react';

function Editor ({code, language, onCodeChange}){
    return (
        <MonacoEditor 
            height = "80vh"
            language = {language}
            value = {code}
            theme = "vs-dark"
            onChange = {(value) => onCodeChange(value)}
        />
    );
}

export default Editor;