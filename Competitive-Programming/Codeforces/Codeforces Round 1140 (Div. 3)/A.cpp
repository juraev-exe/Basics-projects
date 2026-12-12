
#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int t;
    cin >> t;

    while (t--) {
        int n;
        cin >> n;

        int ans = 100;

        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;

            if (x % 3 != 2) {
                ans = min(ans, x);
            }
        }

        if (ans == 100)
            cout << -1 << endl;
        else
            cout << ans << endl;
    }

    return 0;
}
