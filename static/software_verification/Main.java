public class Main {

    public static void main(String[] args) {
        Main.testTTF();
        Main.testFTF();
        Main.testTFF();
        Main.testTFT();
    }


    public static void test(boolean x, boolean y, boolean z) {
        if (x && (y || z)) {
            System.out.printf(String.format("Predicate is T, x:%b, y:%b, z:%b%n", x, y, z));
        } else {
            System.out.printf(String.format("Predicate is F, x:%b, y:%b, z:%b%n", x, y, z));
        }
    }

    public static void testNotCompact(boolean x, boolean y, boolean z) {
        if (x) {
            if (y) {
                System.out.printf(String.format("Predicate is T, x:%b, y:%b, z:%b%n", x, y, z));
            } else if (z) {
                System.out.printf(String.format("Predicate is T, x:%b, y:%b, z:%b%n", x, y, z));
            } else {
                System.out.printf(String.format("Predicate is F, x:%b, y:%b, z:%b%n", x, y, z));
            }
        } else {
            System.out.printf(String.format("Predicate is F, x:%b, y:%b, z:%b%n", x, y, z));
        }
    }

    public static void testTTF () {
        // print true
        Main.test(true, true, false);
    }

    public static void testFTF () {
        // print false
        Main.test(false, true, false);
    }

    public static void testTFF () {
        // print false
        Main.test(true, false, false);
    }
    public static void testTFT () {
        // print true
        Main.test(true, false, true);
    }


}
