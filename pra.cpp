#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    long solve(int A, vector<int> &B, vector<int> &C) {
        vector<int> front, back;
        front.reserve(A);
        back.reserve(A);
        for (int i = 0; i < A; i++) {
            if (B[i] < C[i])
                front.push_back(i);
            else
                back.push_back(i);
        }
        sort(front.begin(), front.end(),
             [&](int i, int j){ return B[i] < B[j]; });
        sort(back.begin(), back.end(),
             [&](int i, int j){ return C[i] > C[j]; });

        long long t1 = 0, t2 = 0;
        auto process = [&](int i) {
            t1 += B[i];
            t2 = max(t2, t1) + C[i];
        };

        for (int i : front) process(i);
        for (int i : back)  process(i);

        return t2;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int A;
    cin >> A;
    vector<int> B(A), C(A);
    for (int i = 0; i < A; i++) cin >> B[i];
    for (int i = 0; i < A; i++) cin >> C[i];

    Solution sol;
    cout << sol.solve(A, B, C) << "\n";
    return 0;
}
