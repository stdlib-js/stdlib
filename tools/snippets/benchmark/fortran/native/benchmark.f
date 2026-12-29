!>
! @license Apache-2.0
!
! Copyright (c) 2026 The Stdlib Authors.
!
! Licensed under the Apache License, Version 2.0 (the "License");
! you may not use this file except in compliance with the License.
! You may obtain a copy of the License at
!
!    http://www.apache.org/licenses/LICENSE-2.0
!
! Unless required by applicable law or agreed to in writing, software
! distributed under the License is distributed on an "AS IS" BASIS,
! WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
! See the License for the specific language governing permissions and
! limitations under the License.
!<

!> Benchmarks.
!
! ## Notes
!
! -   Written in "free form" Fortran 95.
!
!<
program bench
  implicit none
  ! ..
  ! Local constants:
  character(4), parameter :: name = 'TODO' ! if changed, be sure to adjust length
  integer, parameter :: iterations = 1000000
  integer, parameter :: repeats = 3
  ! ..
  ! Run the benchmarks:
  call main()
  ! ..
  ! Functions:
contains
  ! ..
  ! Prints the TAP version.
  ! ..
  subroutine print_version()
    print '(A)', 'TAP version 13'
  end subroutine print_version
  ! ..
  ! Prints the TAP summary.
  !
  ! @param {integer} total - total number of tests
  ! @param {integer} passing - total number of passing tests
  ! @param {integer} failed - total number of failed tests
  ! ..
  subroutine print_summary( total, passing, failed )
    ! ..
    ! Scalar arguments:
    integer, intent(in) :: total, passing, failed
    ! ..
    ! Local variables:
    character(len=999) :: str, tmp
    ! ..
    ! Intrinsic functions:
    intrinsic adjustl, trim
    ! ..
    print '(A)', '#'
    ! ..
    write (str, '(I15)') total ! TAP plan
    tmp = adjustl( str )
    print '(A,A)', '1..', trim( tmp )
    ! ..
    print '(A,A)', '# total ', trim( tmp )
    ! ..
    write (str, '(I15)') passing
    tmp = adjustl( str )
    print '(A,A)', '# pass  ', trim( tmp )
    ! ..
    write (str, '(I15)') failed
    tmp = adjustl( str )
    print '(A,A)', '# fail  ', trim( tmp )
    ! ..
    print '(A)', '#'
    if ( failed > 0 ) then
      print '(A)', '# not ok'
    else
      print '(A)', '# ok'
    end if
  end subroutine print_summary
  ! ..
  ! Prints benchmarks results.
  !
  ! @param {double} elapsed - elapsed time in seconds
  ! ..
  subroutine print_results( elapsed )
    ! ..
    ! Scalar arguments:
    double precision, intent(in) :: elapsed
    ! ..
    ! Local variables:
    double precision :: rate
    character(len=999) :: str, tmp
    ! ..
    ! Intrinsic functions:
    intrinsic dble, adjustl, trim
    ! ..
    rate = dble( iterations ) / elapsed
    ! ..
    print '(A)', '  ---'
    ! ..
    write (str, '(I15)') iterations
    tmp = adjustl( str )
    print '(A,A)', '  iterations: ', trim( tmp )
    ! ..
    write (str, '(f100.9)') elapsed
    tmp = adjustl( str )
    print '(A,A)', '  elapsed: ', trim( tmp )
    ! ..
    write( str, '(f100.9)') rate
    tmp = adjustl( str )
    print '(A,A)', '  rate: ', trim( tmp )
    ! ..
    print '(A)', '  ...'
  end subroutine print_results
  ! ..
  ! Runs a benchmark.
  !
  ! @param {double} elapsed - elapsed time in seconds
  ! @param {string} msg - error message
  ! @return {integer} status code
  ! ..
  integer function benchmark( elapsed, msg )
    ! ..
    ! Scalar arguments:
    double precision, intent(out) :: elapsed
    character(len=999), intent(out) :: msg
    ! ..
    ! Local variables:
    double precision :: x, y, r
    real :: t1, t2
    integer :: i
    ! ..
    ! Intrinsic functions:
    intrinsic random_number, cpu_time
    ! ..
    x = 0.0d0
    y = 0.0d0
    ! ..
    call cpu_time( t1 )
    ! ..
    do i = 1, iterations
      call random_number( r )
      x = r ! TODO
      y = r ! TODO
      if ( y /= y ) then ! TODO
        msg = 'should not return NaN'
        benchmark = 1
        return
      end if
    end do
    ! ..
    call cpu_time( t2 )
    ! ..
    elapsed = t2 - t1
    ! ..
    if ( y /= y ) then ! TODO
      msg = 'should not return NaN'
      benchmark = 1
      return
    end if
    benchmark = 0
    return
  end function benchmark
  ! ..
  ! Main execution sequence.
  ! ..
  subroutine main()
    ! ..
    ! Local variables:
    character(len=999) :: str, tmp, msg
    double precision :: elapsed
    integer :: failures, status, i
    ! ..
    ! Intrinsic functions:
    intrinsic adjustl, trim
    ! ..
    call print_version()
    failures = 0
    do i = 1, repeats
      ! ..
      print '(A,A)', '# fortran::native::', name
      ! ..
      status = benchmark( elapsed, msg )
      ! ..
      if ( status > 0 ) then
        failures = failures + 1
        ! ..
        write (str, '(I15)') i
        tmp = adjustl( str )
        print '(A,A,A,A)', 'not ok ', trim( tmp ), ' ', trim( msg )
      else
        call print_results( elapsed )
        ! ..
        write (str, '(I15)') i
        tmp = adjustl( str )
        print '(A,A,A)', 'ok ', trim( tmp ), ' benchmark finished'
        ! ..
      end if
    end do
    call print_summary( repeats, repeats-failures, failures )
  end subroutine main
end program bench
