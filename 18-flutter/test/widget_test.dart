import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_starter/main.dart';

void main() {
  testWidgets('Counter buttons update and reset the displayed state', (
    tester,
  ) async {
    await tester.pumpWidget(const StarterApp());
    expect(find.text('Count: 0'), findsOneWidget);

    await tester.tap(find.text('Increase'));
    await tester.pump();
    expect(find.text('Count: 1'), findsOneWidget);

    await tester.tap(find.text('Decrease'));
    await tester.tap(find.text('Decrease'));
    await tester.pump();
    expect(find.text('Count: -1'), findsOneWidget);

    await tester.tap(find.text('Reset'));
    await tester.pump();
    expect(find.text('Count: 0'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
