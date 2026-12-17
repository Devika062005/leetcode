
var isValid = function(str) {
    let st = [];

    for (let i = 0; i < str.length; i++) {
        let ch = str[i];

   
        if (ch === '(' || ch === '{' || ch === '[') {
            st.push(ch);
        } else {
           
            if (st.length === 0) {
                return false;
            }

            let top = st[st.length - 1];

            
            if ((top === '(' && ch === ')') ||
                (top === '{' && ch === '}') ||
                (top === '[' && ch === ']')) {
                st.pop();
            } else {
             
                return false;
            }
        }
    }

    return st.length === 0;
};