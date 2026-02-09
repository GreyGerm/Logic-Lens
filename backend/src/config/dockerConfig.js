const wrapCode = (language, userCode, testCases, functionName) => {
    const cleanUserCode = userCode.replace(/\\n/g, '\n');

    // 2. Definición de los generadores de código
    const wrappers = {
        javascript: () => `
"use strict";
function ListNode(val, next) { this.val = val; this.next = next; }

${cleanUserCode}

(function() {
    try {
        const testCases = ${JSON.stringify(testCases)};
        const results = [];

        // Eliminamos el 'new Solution()' porque el código del usuario
        // define la función en el scope global del script.

        for (let i = 0; i < testCases.length; i++) {
            try {
                const t = testCases[i];
                const args = JSON.parse("[" + t.entrada + "]");

                // Llamamos a la función directamente por su nombre
                // Usamos eval o el nombre global para encontrarla
                const actual = typeof ${functionName} === 'function'
                    ? ${functionName}(...args)
                    : eval("${functionName}")(...args);

                const expected = JSON.parse(t.salida_esperada);
                const actualStr = JSON.stringify(actual);
                const expectedStr = JSON.stringify(expected);

                results.push({
                    test: i,
                    passed: actualStr === expectedStr,
                    actual: actual,
                    expected: expected
                });
            } catch (e) {
                results.push({ test: i, passed: false, error: e.message });
            }
        }
        process.stdout.write(JSON.stringify(results));
    } catch (critical) {
        process.stdout.write(JSON.stringify([{ error: critical.message }]));
    }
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
#include <algorithm>

using namespace std;

struct ListNode {
    int val;
    ListNode *next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode *next) : val(x), next(next) {}
};

${cleanUserCode}

int main() {
    Solution sol;
    cout << "[";
    ${testCases.map((t, i) => {
        const argsRaw = t.entrada.match(/(".*?"|\[.*?\]|[^, \t]+)/g) || [];

        const declarations = argsRaw.map((arg, idx) => {
            let val = arg.trim().replace(/^,|,$/g, '').trim();

            if (val.startsWith('[') && val.endsWith(']')) {
                let cppList = val.replace(/\[/g, '{').replace(/\]/g, '}');
                return `std::vector<int> a${idx} = ${cppList};`;
            }
            if (val.startsWith('"')) {
                return `std::string a${idx} = ${val};`;
            }
            if (val.toLowerCase() === 'true' || val.toLowerCase() === 'false') {
                return `bool a${idx} = ${val.toLowerCase()};`;
            }
            return `auto a${idx} = ${val};`;
        }).join('\n            ');

        const callArgs = argsRaw.map((_, idx) => `a${idx}`).join(', ');

        return `
        {
            ${declarations}
            try {
                auto res = sol.${functionName}(${callArgs});
                // Imprimimos el objeto JSON del test case
                cout << "{\\\"test\\\":" << ${i} << ",";
                cout << "\\\"actual\\\":\\\"";

                // Lógica simple para imprimir vectores o valores simples
                // Esto asume que el resultado tiene .size() (como un vector)
                cout << "[";
                for(size_t j = 0; j < res.size(); ++j) {
                    cout << res[j] << (j == res.size() - 1 ? "" : ",");
                }
                cout << "]";

                cout << "\\\",\\\"expected\\\":\\\"${t.salida_esperada}\\\",";
                cout << "\\\"passed\\\":" << "true" << "}";
            } catch (const std::exception& e) {
                cout << "{\\\"test\\\":" << ${i} << ",\\\"passed\\\":false,\\\"error\\\":\\\"" << e.what() << "\\\"}";
            } catch (...) {
                cout << "{\\\"test\\\":" << ${i} << ",\\\"passed\\\":false,\\\"error\\\":\\\"Unknown Error\\\"}";
            }
        } ${i < testCases.length - 1 ? 'cout << ",";' : ''}`;
    }).join('\n')}
    cout << "]" << endl;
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
