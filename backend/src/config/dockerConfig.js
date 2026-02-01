const templates = {
    cpp: (userCode, testCases = []) => `
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <map>
using namespace std;

class Solution {
public:
    ${userCode}
};

int main() {
    Solution sol;
    // Automatizamos casos de prueba si vienen definidos
    // Por ejemplo, si el problema espera sol.test()
    try {
        ${testCases.map(tc => `cout << "Input: ${tc.input} | Output: " << sol.test(${tc.input}) << endl;`).join('\n')}
    } catch (...) {
        cerr << "Runtime Error en los casos de prueba" << endl;
    }
    return 0;
}
`,
    python: (userCode, testCases = []) => `
import sys

class Solution:
${userCode.split('\n').map(line => '    ' + line).join('\n')}

if __name__ == "__main__":
    sol = Solution()
    test_cases = ${JSON.stringify(testCases)}
    for tc in test_cases:
        try:
            # Si el usuario definió 'test', lo ejecutamos
            if hasattr(sol, 'test'):
                result = sol.test(*tc['args']) if isinstance(tc['args'], list) else sol.test(tc['args'])
                print(f"Result: {result}")
        except Exception as e:
            print(f"Error: {e}", file=sys.stderr)
`,
    java: (userCode) => `
import java.util.*;

public class Solution {
    ${userCode}

    public static void main(String[] args) {
        Solution sol = new Solution();
        // En Java usamos reflexión para ver si el método test existe y llamarlo
        try {
            var method = Arrays.stream(sol.getClass().getMethods())
                               .filter(m -> m.getName().equals("test"))
                               .findFirst();
            if(method.isPresent()) {
                System.out.println(method.get().invoke(sol));
            }
        } catch (Exception e) {
            System.err.println("Error ejecutando pruebas: " + e.getMessage());
        }
    }
}
`
};

module.exports = templates;