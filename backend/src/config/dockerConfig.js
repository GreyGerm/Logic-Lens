const wrapCode = (language, userCode, testCases, functionName) => { 
    const cleanUserCode = userCode.replace(/\\n/g, '\n');

    // 2. Definición de los generadores de código
    const wrappers = {
        javascript: () => `
            function ListNode(val, next) { this.val = val; this.next = next; }
            ${cleanUserCode}
            (function() {
                const testCases = ${JSON.stringify(testCases)};
                const results = testCases.map((t, i) => {
                    try {
                        const args = JSON.parse("[" + t.entrada + "]"); 
                        const sol = new Solution();
                        const actual = sol["${functionName}"](...args);
                        const expected = JSON.parse(t.salida_esperada);
                        return { test: i, passed: JSON.stringify(actual) === JSON.stringify(expected), actual, expected };
                    } catch (e) { return { test: i, passed: false, error: e.message }; }
                });
                process.stdout.write(JSON.stringify(results));
            })();`,

        python: () => `
import json
from typing import List, Optional
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

${cleanUserCode}

test_cases = ${JSON.stringify(testCases)}
results = []
sol = Solution()
for i, t in enumerate(test_cases):
    try:
        args = json.loads("[" + t['entrada'] + "]")
        result = getattr(sol, "${functionName}")(*args)
        expected = json.loads(t['salida_esperada'])
        results.append({"test": i, "passed": result == expected, "actual": result, "expected": expected})
    except Exception as e:
        results.append({"test": i, "passed": False, "error": str(e)})
print(json.dumps(results))`,

        cpp: () => `
#include <iostream>
#include <vector>
#include <string>

using namespace std;

${cleanUserCode}

int main() {
    Solution sol;
    ${testCases.map((t, i) => {
        // 1. Separar la entrada: "[2,7,11,15], 9" -> ["[2,7,11,15]", "9"]
        const argsRaw = t.entrada.split(/,(?![^[]*\])/);
        
        // 2. Preparar las variables para C++
        const declarations = argsRaw.map((arg, idx) => {
            let val = arg.trim();
            if (val.startsWith('"""') || (val.startsWith('"') && !val.startsWith('['))) {
                let cleanStr = val.replace(/"""/g, '"');
                return `std::string a${idx} = ${cleanStr};`;
            }
            
            
            if (val.startsWith('[') && val.endsWith(']')) {
                
                let list = val.replace(/\[/g, ' ').replace(/\]/g, ' ');
                
                return `std::vector<int> a${idx} = ${list};`;
            }
            return `auto a${idx} = ${val};`;
        }).join('\n        ');

        
        const callArgs = argsRaw.map((_, idx) => `a${idx}`).join(', ');

        return `
    {
        ${declarations}
        auto res = sol.${functionName}(${callArgs});
        cout << "test_${i}:[";
        for(int i=0; i<res.size(); ++i) cout << res[i] << (i==res.size()-1 ? "" : ",");
        cout << "]" << endl;
    }`;
    }).join('\n')}
    return 0;
}`,

        java: () => `
import java.util.*;

${cleanUserCode}

class SolutionRunner {
    public static void main(String[] args) {
        Solution sol = new Solution();
        StringBuilder sb = new StringBuilder();
        sb.append("[");
        ${testCases.map((t, i) => {
            const argsRaw = t.entrada.split(/,(?![^[]*\])/);
            
            // Formatear argumentos para Java (new int[]{...}, strings, etc)
            const formattedArgs = argsRaw.map(arg => {
                let val = arg.trim();
                if (val.startsWith('"""')) val = val.replace(/"""/g, '"');
                if (val.startsWith('[') && val.endsWith(']')) {
                    return "new int[]" + val.replace(/\[/g, '{').replace(/\]/g, '}');
                }
                return val;
            }).join(', ');

            return `
            try {
                Object res = sol.${functionName}(${formattedArgs});
                String act;
                if (res instanceof int[]) {
                    act = Arrays.toString((int[])res).replace(" ", "");
                } else if (res instanceof Object[]) {
                    act = Arrays.deepToString((Object[])res).replace(" ", "");
                } else {
                    act = String.valueOf(res);
                }
                String expected = "${t.salida_esperada}".replace(" ", "");
                boolean p = act.equals(expected);
                sb.append("{\\\"test\\\":" + ${i} + ",\\\"passed\\\":" + p + ",\\\"actual\\\":\\\"" + act + "\\\",\\\"expected\\\":\\\"" + expected + "\\\"}");
            } catch (Exception e) {
                String msg = e.getMessage() != null ? e.getMessage() : "Error";
                sb.append("{\\\"test\\\":" + ${i} + ",\\\"passed\\\":false,\\\"error\\\":\\\"" + msg + "\\\"}");
            }
            ${i < testCases.length - 1 ? 'sb.append(",");' : ''}`;
        }).join('\n')}
        sb.append("]");
        System.out.println(sb.toString());
    }
}`
    };

    // 3. Ejecución del wrapper seleccionado
    return wrappers[language] ? wrappers[language]() : userCode;
};

module.exports = { wrapCode };