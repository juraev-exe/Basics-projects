
#include <iostream>
#include <algorithm>
#include <vector>
#include <cmath>    
#include <bits/stdc++.h>
using namespace std;

int main() {
    int t;
    cin >> t;

    while (t--) {
        int n;
        long long x;
        cin >> n >> x;

        vector<long long> a(n);

        for (int i = 0; i < n; i++) {
            cin >> a[i];
        }

        long long prev = 0;
        string ans = "";

        for (int i = 0; i < n; i++) {

            long long best = LLONG_MAX;
            char operation = '?';

            if (a[i] >= prev && a[i] < best) {
                best = a[i];
                operation = '-';
            }

            if (a[i] + x >= prev && a[i] + x < best) {
                best = a[i] + x;
                operation = '+';
            }

            if (a[i] * x >= prev && a[i] * x < best) {
                best = a[i] * x;
                operation = '*';
            }

            if (best == LLONG_MAX) {
                ans = "-1";
                break;
            }

            ans += operation;
            prev = best;
        }

        cout << ans << '\n';
    }
    return 0;
}
