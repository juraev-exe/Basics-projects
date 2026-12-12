
#include <iostream>
#include <algorithm>
#include <vector>
#include <cmath>
using namespace std;

int main() {
    int t;
    cin >> t;

    while (t--) {
        int n;
        cin >> n;

        vector<pair<int, int>> boxes(n);

        for (int i = 0; i < n; i++) {
            cin >> boxes[i].first;
            boxes[i].second = i + 1;
        }

        sort(boxes.rbegin(), boxes.rend());

        int current = 1;
        long long distance = 0;

        for (auto box : boxes) {
            distance += abs(current - box.second);
            current = box.second;
        }

        cout << distance << '\n';
    }

    return 0;
}
