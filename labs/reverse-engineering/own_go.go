// Self-authored Go fixture for offline educational binary analysis.
package main
import (
  "fmt"
  "os"
  "strconv"
)
func classify(n int) string {
  if n == 0 { return "zero" }
  if n < 10 { return "small" }
  return "large"
}
func main() {
  if len(os.Args)!=2 { fmt.Fprintln(os.Stderr,"usage: own_go NUMBER_0_TO_100"); os.Exit(2) }
  n,e:=strconv.Atoi(os.Args[1])
  if e!=nil || n<0 || n>100 { fmt.Fprintln(os.Stderr,"invalid input"); os.Exit(2) }
  fmt.Printf("DYRAXIUM:%d:%s\n",n,classify(n))
}
